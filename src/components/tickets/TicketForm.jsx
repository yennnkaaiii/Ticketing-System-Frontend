import { useState } from 'react';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import Button from '../common/Button';
import { validateForm, isRequired, maxLength } from '../../utils/validators';
import { TICKET_TYPE, TICKET_TYPE_LABELS, TICKET_PRIORITY, PRIORITY_LABELS } from '../../utils/constants';

const typeOptions = Object.values(TICKET_TYPE).map((t) => ({ value: t, label: TICKET_TYPE_LABELS[t] }));
const priorityOptions = Object.values(TICKET_PRIORITY).map((p) => ({ value: p, label: PRIORITY_LABELS[p] }));

const schema = {
  title: [isRequired, maxLength(150)],
  type: [isRequired],
  priority: [isRequired],
  module: [isRequired],
  description: [isRequired],
};

export default function TicketForm({ initialValues, onSubmit, submitting, submitLabel = 'Simpan', isEditMode = false }) {
  const [values, setValues] = useState({
    title: initialValues?.title || '',
    type: initialValues?.type || '',
    priority: initialValues?.priority || '',
    module: initialValues?.module || '',
    description: initialValues?.description || '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(values, schema);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // NOTE: the backend's update endpoint has no `type` field in its schema
    // (only title/description/priority/module) - sending it would silently
    // be ignored, so it's excluded here rather than implying it saved.
    const { type, ...editableValues } = values;
    onSubmit(isEditMode ? editableValues : values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="title"
        label="Judul Ticket"
        placeholder="Ringkasan singkat masalah/permintaan"
        value={values.title}
        onChange={handleChange('title')}
        error={errors.title}
        required
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Select
            id="type"
            label="Jenis Ticket"
            options={typeOptions}
            value={values.type}
            onChange={handleChange('type')}
            error={errors.type}
            disabled={isEditMode}
            required
          />
          {isEditMode && (
            <p className="mt-1 text-xs text-slate-400">Jenis ticket tidak dapat diubah setelah dibuat.</p>
          )}
        </div>
        <Select
          id="priority"
          label="Prioritas"
          options={priorityOptions}
          value={values.priority}
          onChange={handleChange('priority')}
          error={errors.priority}
          required
        />
      </div>

      <Input
        id="module"
        label="Modul Aplikasi"
        placeholder="Contoh: Modul Login, Modul Pembayaran"
        value={values.module}
        onChange={handleChange('module')}
        error={errors.module}
        required
      />

      <Textarea
        id="description"
        label="Deskripsi"
        placeholder="Jelaskan detail masalah atau permintaan fitur secara lengkap"
        rows={6}
        value={values.description}
        onChange={handleChange('description')}
        error={errors.description}
        required
      />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="submit" loading={submitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
