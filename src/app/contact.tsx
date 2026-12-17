import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { MapEmbed } from '../components/MapEmbed';
import { Page } from '../components/Page';
import { Body, Button, Container, Eyebrow, Heading, Photo, useIsWide } from '../components/ui';
import { contact, links, shop } from '../content/site';
import { colors, fonts } from '../theme';

export default function Contact() {
  const isWide = useIsWide();

  return (
    <Page
      title="Contact"
      path="/contact"
      description={`Call, WhatsApp or drop by ${shop.name} in ${shop.city}. Open ${shop.hoursLong}. Custom builds, repairs and bike chats welcome.`}>
      <Container style={{ paddingTop: isWide ? 112 : 64, paddingBottom: isWide ? 72 : 48 }}>
        <Eyebrow>{contact.title}</Eyebrow>
        <Heading level={1} style={[{ maxWidth: 900 }, !isWide && { fontSize: 28, lineHeight: 35 }]}>
          {contact.intro}
        </Heading>
      </Container>

      <Container style={{ paddingBottom: isWide ? 72 : 48 }}>
        <Photo
          source={require('../../assets/images/shopfront-rasmus.jpg')}
          alt="Rasmus sitting outside the BiciWorks shop window in Girona"
          style={{ aspectRatio: isWide ? 21 / 8 : 4 / 3 }}
          position="center"
        />
      </Container>

      <Container style={{ paddingBottom: isWide ? 112 : 72 }}>
        <View style={[styles.split, !isWide && styles.stack]}>
          <View style={(isWide ? styles.splitItem : null)}>
            <Heading level={3}>{contact.detailsTitle}</Heading>
            <Body style={{ marginTop: 16 }}>{contact.details}</Body>

            <View style={styles.detailList}>
              <Detail label="Hours" value={shop.hoursLong} />
              <Detail label="Location" value={shop.address} />
              <Detail label="Phone" value={shop.phoneDisplay} />
              <Detail label="Email" value={shop.email} />
            </View>

            <View style={styles.buttonRow}>
              <Button href={links.call} label="Call now" />
              <Button href={links.whatsapp()} label="Message on WhatsApp" variant="outline" external />
            </View>
          </View>

          <View style={[(isWide ? styles.splitItem : null), styles.formCard]}>
            <Heading level={3}>{contact.formTitle}</Heading>
            <Body style={{ marginTop: 12, fontSize: 16, lineHeight: 26 }}>{contact.formIntro}</Body>
            <ContactForm />
          </View>
        </View>
      </Container>

      <MapEmbed />
    </Page>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detail}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

// "Send message" emails the shop inbox via /api/contact; WhatsApp opens a pre-filled chat.
function ContactForm() {
  const [name, setName] = useState('');
  const [reply, setReply] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [company, setCompany] = useState(''); // honeypot, hidden from people

  const validate = () => {
    if (!name.trim() || !message.trim()) {
      setError('Add your name and a few words about your bike or project.');
      return false;
    }
    setError('');
    return true;
  };

  const sendEmail = async () => {
    if (!validate() || status === 'sending') return;
    setStatus('sending');
    const replyTo = reply.trim();
    try {
      const res = await fetch(links.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: name.trim(), contact: replyTo, message: message.trim(), company }),
      });
      if (!res.ok) throw new Error('send failed');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    const text = `Hi Rasmus, it's ${name.trim()}${reply.trim() ? ` (${reply.trim()})` : ''}.\n\n${message.trim()}`;
    Linking.openURL(links.whatsapp(text));
  };

  if (status === 'sent') {
    return (
      <View style={styles.sentBox} role="status" aria-live="polite">
        <Text style={styles.sentTitle}>Message sent. Cheers, {name.trim().split(' ')[0]}!</Text>
        <Text style={styles.sentBody}>
          Rasmus will get back to you soon. If it's urgent, give him a call or swing by the workshop.
        </Text>
        <Pressable
          onPress={() => {
            setStatus('idle');
            setMessage('');
          }}
          role="button">
          <Text style={styles.sentLink}>Send another message</Text>
        </Pressable>
      </View>
    );
  }

  const sending = status === 'sending';

  return (
    <View style={{ marginTop: 24, gap: 14 }}>
      <Field label="Name" value={name} onChangeText={setName} autoComplete="name" />
      <Field label="Email or phone" value={reply} onChangeText={setReply} autoComplete="email" />
      <Field
        label="What kind of riding do you do, or what's the project?"
        value={message}
        onChangeText={setMessage}
        multiline
      />
      <View style={styles.honeypot} aria-hidden>
        <TextInput value={company} onChangeText={setCompany} tabIndex={-1} autoComplete="off" />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {status === 'error' ? (
        <Text style={styles.error} role="alert">
          That didn't go through. Try again, or send it on WhatsApp instead.
        </Text>
      ) : null}
      <View style={styles.submitRow}>
        <Pressable
          onPress={sendEmail}
          disabled={sending}
          role="button"
          aria-busy={sending}
          style={({ pressed }) => [styles.submit, (pressed || sending) && { opacity: 0.7 }]}>
          <Text style={styles.submitLabel}>{sending ? 'Sending…' : 'Send message'}</Text>
        </Pressable>
        <Pressable
          onPress={sendWhatsApp}
          role="button"
          style={({ pressed }) => [styles.submit, styles.submitAlt, pressed && { opacity: 0.85 }]}>
          <Text style={[styles.submitLabel, { color: colors.ink }]}>Send on WhatsApp</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Field({
  label,
  multiline,
  ...props
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  multiline?: boolean;
  autoComplete?: 'name' | 'email';
}) {
  return (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        {...props}
        aria-label={label}
        multiline={multiline}
        numberOfLines={multiline ? 5 : 1}
        style={[styles.input, multiline && { minHeight: 130, textAlignVertical: 'top' }]}
        placeholderTextColor={colors.muted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  split: { flexDirection: 'row', gap: 64 },
  stack: { flexDirection: 'column', gap: 48 },
  splitItem: { flex: 1 },
  detailList: { marginTop: 28, borderTopWidth: 1, borderTopColor: colors.line },
  detail: {
    flexDirection: 'row',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    gap: 16,
  },
  detailLabel: { width: 90, fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink },
  detailValue: { flex: 1, fontFamily: fonts.body, fontSize: 15, color: colors.inkSoft },
  buttonRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 28 },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: 6,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.line,
  },
  fieldLabel: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.ink, marginBottom: 6 },
  input: {
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.ink,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: colors.paper,
  },
  error: { fontFamily: fonts.bodyMedium, color: colors.accentDark, fontSize: 14 },
  submitRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 6 },
  submitAlt: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.ink },
  submit: {
    flexGrow: 1,
    flexBasis: 180,
    backgroundColor: colors.ink,
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: 'center',
  },
  submitLabel: { fontFamily: fonts.bodyBold, color: colors.paper, fontSize: 16 },
  honeypot: { position: 'absolute', left: -10000, width: 1, height: 1, overflow: 'hidden' },
  sentBox: {
    marginTop: 24,
    padding: 24,
    borderRadius: 6,
    backgroundColor: colors.paper,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
    gap: 10,
  },
  sentTitle: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
  sentBody: { fontFamily: fonts.body, fontSize: 16, lineHeight: 25, color: colors.inkSoft },
  sentLink: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.accent, marginTop: 4 },
  hint: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, textAlign: 'center' },
});
