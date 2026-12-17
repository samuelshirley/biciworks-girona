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
        <Heading level={1} style={{ maxWidth: 900 }}>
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
          <View style={styles.splitItem}>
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

          <View style={[styles.splitItem, styles.formCard]}>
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

// Until a form backend is chosen, "Send" opens WhatsApp with the message pre-filled.
function ContactForm() {
  const [name, setName] = useState('');
  const [reply, setReply] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const send = () => {
    if (!name.trim() || !message.trim()) {
      setError('Add your name and a few words about your bike or project.');
      return;
    }
    setError('');
    const text = `Hi Rasmus, it's ${name.trim()}${reply.trim() ? ` (${reply.trim()})` : ''}.\n\n${message.trim()}`;
    Linking.openURL(links.whatsapp(text));
  };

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
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable
        onPress={send}
        role="button"
        style={({ pressed }) => [styles.submit, pressed && { opacity: 0.85 }]}>
        <Text style={styles.submitLabel}>Send message</Text>
      </Pressable>
      <Text style={styles.hint}>Opens WhatsApp with your message ready to go.</Text>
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
    padding: 32,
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
  submit: {
    backgroundColor: colors.ink,
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 6,
  },
  submitLabel: { fontFamily: fonts.bodyBold, color: colors.paper, fontSize: 16 },
  hint: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, textAlign: 'center' },
});
