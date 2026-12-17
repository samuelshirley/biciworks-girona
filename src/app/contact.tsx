import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View, type TextStyle } from 'react-native';

import { Link, type Href } from 'expo-router';

import { MapEmbed } from '../components/MapEmbed';
import { Page } from '../components/Page';
import { PageIntro } from '../components/Sections';
import { Body, Button, Container, Heading, useIsWide } from '../components/ui';
import { contact, links, shop } from '../content/site';
import { colors, fonts } from '../theme';

export default function Contact() {
  const isWide = useIsWide();

  return (
    <Page
      title="Contact"
      path="/contact"
      description={`Get in touch with ${shop.name} in ${shop.city}: call, WhatsApp or drop by ${shop.address}. Coffee’s always on.`}>
      <PageIntro label={`04 / ${contact.title}`} title={contact.intro} />

      <Container style={{ paddingVertical: isWide ? 96 : 56 }}>
        <View style={[styles.split, !isWide && styles.stack]}>
          <View style={isWide ? styles.splitItem : null}>
            <Heading level={3}>{contact.detailsTitle}</Heading>
            <Body style={{ marginTop: 16, marginBottom: 28 }}>{contact.details}</Body>
            <View style={styles.detailList}>
              <Detail label="Address" value={shop.address} href={links.map} />
              <Detail label="Phone" value={shop.phoneDisplay} href={links.call} />
              <Detail label="Email" value={shop.email} href={links.email} />
              <Detail label="Hours" value={shop.hours.map((h) => `${h.days}: ${h.time}`).join('\n')} />
            </View>

            <View style={styles.buttonRow}>
              <Button href={links.call} label="Call now" />
              <Button href={links.whatsapp()} label="Message on WhatsApp" variant="outline" external />
            </View>
          </View>

          <View style={[isWide ? styles.splitItem : null, styles.formCard]}>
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

function Detail({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <View style={styles.detail}>
      <Text style={styles.detailLabel}>{label}</Text>
      {href ? (
        <Link href={href as Href} style={styles.detailValue} target={href.startsWith('http') ? '_blank' : undefined}>
          {value}
        </Link>
      ) : (
        <Text style={styles.detailValue}>{value}</Text>
      )}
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
  detailList: { borderTopWidth: 1, borderTopColor: colors.line },
  detail: {
    flexDirection: 'row',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    gap: 16,
  },
  detailLabel: {
    width: 76,
    fontFamily: fonts.mono,
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.muted,
    paddingTop: 3,
  },
  detailValue: { flex: 1, fontFamily: fonts.displayBook, fontSize: 17, lineHeight: 26, color: colors.ink, overflowWrap: 'anywhere' } as TextStyle,
  buttonRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 28 },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: 2,
    padding: 28,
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
    borderRadius: 2,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: colors.paper,
  },
  error: { fontFamily: fonts.bodyMedium, color: '#B3261E', fontSize: 14 },
  submitRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 6 },
  submitAlt: { backgroundColor: colors.accent },
  submit: {
    flexGrow: 1,
    flexBasis: 180,
    backgroundColor: colors.ink,
    borderRadius: 2,
    paddingVertical: 15,
    alignItems: 'center',
  },
  submitLabel: {
    fontFamily: fonts.mono,
    color: colors.onDark,
    fontSize: 14,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  honeypot: { position: 'absolute', left: -10000, width: 1, height: 1, overflow: 'hidden' },
  sentBox: {
    marginTop: 24,
    padding: 24,
    borderRadius: 2,
    backgroundColor: colors.paper,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
    gap: 10,
  },
  sentTitle: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
  sentBody: { fontFamily: fonts.body, fontSize: 16, lineHeight: 25, color: colors.inkSoft },
  sentLink: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, textDecorationLine: 'underline', marginTop: 4 },
  hint: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, textAlign: 'center' },
});
