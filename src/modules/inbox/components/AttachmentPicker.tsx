import { useState, useRef } from 'react';
import { ShoppingBag, Upload, X } from 'lucide-react';
import { Drawer, Button, Tabs } from '@/design-system';

interface AttachmentFile {
  name: string;
  size: string;
  type: 'image' | 'video' | 'document';
  previewUrl?: string;
}

interface AttachmentPickerProps {
  open: boolean;
  onClose: () => void;
  onSend: (file: AttachmentFile) => void;
}

const MOCK_CATALOGUES = [
  { id: 'prod_001', name: 'Summer Linen Kurta Set', sku: 'NR-KUR-LN-001', price: '₹2,499' },
  { id: 'prod_002', name: 'Festive Silk Saree — Banarasi', sku: 'NR-SAR-SLK-022', price: '₹8,900' },
  { id: 'prod_003', name: "Cotton Casual Shirt — Men's", sku: 'NR-SHR-CTN-045', price: '₹1,299' },
  { id: 'prod_004', name: 'Denim Slim Fit Jeans', sku: 'NR-JNS-DEN-078', price: '₹1,899' },
  { id: 'prod_005', name: 'Traditional Embroidered Dupatta', sku: 'NR-DUP-EMB-011', price: '₹749' },
];

const TABS = [
  { id: 'image', label: 'Image' },
  { id: 'video', label: 'Video' },
  { id: 'document', label: 'Document' },
  { id: 'catalogue', label: 'Catalogue' },
];

function UploadZone({
  accept,
  hint,
  fileType,
  onFileSelected,
}: {
  accept: string;
  hint: string;
  fileType: 'image' | 'video' | 'document';
  onFileSelected: (f: AttachmentFile) => void;
}) {
  const [preview, setPreview] = useState<AttachmentFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const mockFile: AttachmentFile = {
      name: file.name,
      size: `${(file.size / 1024).toFixed(0)} KB`,
      type: fileType,
      previewUrl: fileType === 'image' ? URL.createObjectURL(file) : undefined,
    };
    setPreview(mockFile);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 12 }}>
      {!preview ? (
        <div
          onClick={() => inputRef.current?.click()}
          style={{
            border: '2px dashed var(--crm-border)', borderRadius: 10, padding: 32,
            textAlign: 'center', cursor: 'pointer', transition: 'border-color 0.15s',
          }}
          onMouseOver={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--crm-text-brand)'; }}
          onMouseOut={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--crm-border)'; }}
        >
          <Upload size={28} style={{ color: 'var(--crm-text-muted)', display: 'block', margin: '0 auto 8px' }} />
          <div style={{ fontSize: 13, color: 'var(--crm-text-secondary)', marginBottom: 4 }}>
            Click to browse or drag & drop
          </div>
          <div style={{ fontSize: 11, color: 'var(--crm-text-muted)' }}>{hint}</div>
          <input ref={inputRef} type="file" accept={accept} style={{ display: 'none' }} onChange={handleChange} />
        </div>
      ) : (
        <div style={{ border: '1px solid var(--crm-border)', borderRadius: 8, padding: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--crm-text-primary)' }}>{preview.name}</div>
              <div style={{ fontSize: 11, color: 'var(--crm-text-muted)' }}>{preview.size}</div>
            </div>
            <button
              onClick={() => setPreview(null)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--crm-text-muted)' }}
            >
              <X size={16} />
            </button>
          </div>
          {preview.previewUrl && (
            <img
              src={preview.previewUrl}
              alt="preview"
              style={{ maxWidth: '100%', maxHeight: 180, borderRadius: 6, objectFit: 'cover', display: 'block' }}
            />
          )}
          <div style={{ marginTop: 12 }}>
            <Button variant="primary" size="sm" onClick={() => onFileSelected(preview)}>
              Send {fileType === 'image' ? 'Image' : fileType === 'video' ? 'Video' : 'Document'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function CatalogueTab({ onSend }: { onSend: (file: AttachmentFile) => void }) {
  const [search, setSearch] = useState('');
  const filtered = MOCK_CATALOGUES.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 12 }}>
      <input
        type="text"
        placeholder="Search products…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%', boxSizing: 'border-box', padding: '6px 10px',
          border: '1px solid var(--crm-border)', borderRadius: 6,
          fontSize: 12, background: 'var(--crm-bg-secondary)', color: 'var(--crm-text-primary)',
        }}
      />
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--crm-text-muted)', fontSize: 12 }}>
          No products found.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filtered.map((prod) => (
            <div
              key={prod.id}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 12px', border: '1px solid var(--crm-border)', borderRadius: 8,
                background: 'var(--crm-bg-secondary)',
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ width: 40, height: 40, borderRadius: 6, background: 'var(--crm-bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ShoppingBag size={16} style={{ color: 'var(--crm-text-muted)' }} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--crm-text-primary)' }}>{prod.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--crm-text-muted)' }}>{prod.sku} · {prod.price}</div>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onSend({ name: prod.name, size: '', type: 'document' })}
              >
                Share
              </Button>
            </div>
          ))}
        </div>
      )}
      <div style={{ fontSize: 11, color: 'var(--crm-text-muted)', marginTop: 4 }}>
        Catalogue managed in Products. Shared as a WhatsApp catalogue message.
      </div>
    </div>
  );
}

export function AttachmentPicker({ open, onClose, onSend }: AttachmentPickerProps) {
  const [activeTab, setActiveTab] = useState('image');

  function handleSend(f: AttachmentFile) {
    onSend(f);
    onClose();
  }

  return (
    <Drawer open={open} title="Send Attachment" onClose={onClose}>
      <Tabs tabs={TABS} activeId={activeTab} onChange={setActiveTab} ariaLabel="Attachment type" />

      {activeTab === 'image' && (
        <UploadZone
          accept="image/*"
          hint="JPEG, PNG, WebP — max 5 MB"
          fileType="image"
          onFileSelected={handleSend}
        />
      )}
      {activeTab === 'video' && (
        <UploadZone
          accept="video/mp4,video/3gp"
          hint="MP4 or 3GP — max 16 MB"
          fileType="video"
          onFileSelected={handleSend}
        />
      )}
      {activeTab === 'document' && (
        <UploadZone
          accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"
          hint="PDF, Office formats — max 100 MB"
          fileType="document"
          onFileSelected={handleSend}
        />
      )}
      {activeTab === 'catalogue' && <CatalogueTab onSend={handleSend} />}
    </Drawer>
  );
}
