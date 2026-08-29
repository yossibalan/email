import emailjs from '@emailjs/react-native';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// ── EmailJS credentials ──────────────────────────────────────────────────────
// Sign up at https://www.emailjs.com, create a service + template, then paste
// your IDs here.
const EMAILJS_SERVICE_ID  = 'service_c2ni2l9';
const EMAILJS_TEMPLATE_ID = 'template_ljm24iq';
const EMAILJS_PUBLIC_KEY  = 'didJpTpmbVag5l7hR';
// ─────────────────────────────────────────────────────────────────────────────

export default function ReportScreen() {
  const insets = useSafeAreaInsets();
  const [subject, setSubject]     = useState('');
  const [className, setClassName] = useState('');
  const [comment, setComment]     = useState('');
  const [sending, setSending]     = useState(false);

  async function handleSend() {
    if (!subject.trim()) {
      Alert.alert('Missing field', 'Please enter a subject.');
      return;
    }
    if (!className.trim()) {
      Alert.alert('Missing field', 'Please enter the class.');
      return;
    }
    if (!comment.trim()) {
      Alert.alert('Missing field', 'Please describe the issue.');
      return;
    }

    setSending(true);
    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          subject,
          class_name: className,
          comment,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      console.log('EmailJS response:', response?.status, response?.text);
      if (response?.status === 200) {
        Alert.alert('Sent!', 'Your report was sent successfully.');
        setSubject('');
        setClassName('');
        setComment('');
      } else {
        Alert.alert('Error', `Unexpected response: ${response?.status} ${response?.text}`);
      }
    } catch (err) {
      const message = err?.text || err?.message || JSON.stringify(err);
      Alert.alert('Error', `Failed to send: ${message}`);
      console.error('EmailJS error:', err);
    } finally {
      setSending(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { paddingBottom: insets.bottom + 24 }]}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Report a Classroom Issue</Text>
      <Text style={styles.subtitle}>Fill in the details below and tap Send.</Text>

      <Text style={styles.label}>Subject</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Projector not working"
        placeholderTextColor="#aaa"
        value={subject}
        onChangeText={setSubject}
        returnKeyType="next"
        editable={!sending}
      />

      <Text style={styles.label}>Class / Room</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Room 12 / Class 5B"
        placeholderTextColor="#aaa"
        value={className}
        onChangeText={setClassName}
        returnKeyType="next"
        editable={!sending}
      />

      <Text style={styles.label}>Issue Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Describe the problem in detail..."
        placeholderTextColor="#aaa"
        value={comment}
        onChangeText={setComment}
        multiline
        numberOfLines={5}
        textAlignVertical="top"
        returnKeyType="done"
        editable={!sending}
      />

      <TouchableOpacity
        style={[styles.button, sending && styles.buttonDisabled]}
        onPress={handleSend}
        activeOpacity={0.8}
        disabled={sending}
      >
        {sending
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.buttonText}>Send Report</Text>
        }
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#f5f7fa',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 28,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dde1e7',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    fontSize: 16,
    color: '#1a1a2e',
    marginBottom: 20,
  },
  textArea: {
    minHeight: 120,
    paddingTop: 12,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: '#93b4f5',
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
