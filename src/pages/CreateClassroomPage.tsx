import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import {
  BarChart3,
  GraduationCap,
  Image as ImageIcon,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  createClassroomSchema,
  type CreateClassroomFormValues,
} from '../schemas/classroomSchema';
import { createClassroom } from '../services/classroomService';
import type { MarkVisibility } from '../types/classroom';

const VISIBILITY_OPTIONS: Array<{
  value: MarkVisibility;
  title: string;
  description: string;
}> = [
  {
    value: 'ALLHIDDEN',
    title: 'All hidden',
    description: 'Students cannot see individual marks or their overall total.',
  },
  {
    value: 'ALLSHOWN',
    title: 'All shown',
    description: 'Students can see individual marks and their overall total.',
  },
  {
    value: 'TOTALHIDDEN',
    title: 'Total hidden',
    description: 'Students can see individual marks, but not their overall total.',
  },
  {
    value: 'TOTALSHOWN',
    title: 'Total shown',
    description: 'Students can see their overall total, but not individual marks.',
  },
];

export default function CreateClassroomPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateClassroomFormValues>({
    resolver: zodResolver(createClassroomSchema),
    defaultValues: {
      name: '',
      subject: '',
      description: '',
      markVisibility: 'ALLHIDDEN',
      bannerPart: undefined,
    },
  });

  const bannerFile = watch('bannerPart');

  const previewUrl = useMemo(() => {
    if (!bannerFile) return null;
    return URL.createObjectURL(bannerFile);
  }, [bannerFile]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file.');
      e.target.value = '';
      return;
    }

    setValue('bannerPart', file, { shouldValidate: true });
  };

  const handleRemoveBanner = () => {
    setValue('bannerPart', undefined, { shouldValidate: true });
    const input = document.getElementById('bannerPart') as HTMLInputElement | null;
    if (input) input.value = '';
  };

  const onSubmit = async (values: CreateClassroomFormValues) => {
    try {
      const result = await createClassroom(values);
      toast.success('Classroom created.');
      reset();
      navigate(`/classroomnew?teachercode=${encodeURIComponent(result.teacherCode)}`);
    } catch {
      toast.error('Failed to create classroom.');
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 1050 }}>
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Create a classroom</h2>
        <p className="text-muted mb-0">
          Set up a new classroom and invite teachers and students to join.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Classroom information */}
        <div className="content-panel">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="app-brand-mark">
              <GraduationCap size={20} />
            </div>
            <div>
              <h3 className="panel-title">Classroom information</h3>
              <p className="text-muted small mb-0">
                Give your classroom a name and describe what it is about.
              </p>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="classroomName" className="form-label">
              Classroom name <span className="text-danger">*</span>
            </label>
            <input
              id="classroomName"
              type="text"
              maxLength={45}
              placeholder="e.g. Introduction to Java Programming"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              {...register('name')}
            />
            {errors.name ? (
              <div className="invalid-feedback d-block">{errors.name.message}</div>
            ) : (
              <span className="form-help">Maximum 45 characters.</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="classroomSubject" className="form-label">
              Subject <span className="text-danger">*</span>
            </label>
            <input
              id="classroomSubject"
              type="text"
              maxLength={45}
              placeholder="e.g. Computer Science"
              className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
              {...register('subject')}
            />
            {errors.subject ? (
              <div className="invalid-feedback d-block">{errors.subject.message}</div>
            ) : (
              <span className="form-help">Specify the subject or field of study.</span>
            )}
          </div>

          <div className="form-group mb-0">
            <label htmlFor="classroomDescription" className="form-label">
              Description <span className="text-muted fw-normal">(Optional)</span>
            </label>
            <textarea
              id="classroomDescription"
              rows={4}
              placeholder="Tell students and teachers what this classroom is about..."
              className="form-control"
              {...register('description')}
            />
            <span className="form-help">
              You can provide course details, learning objectives, schedules, or other useful information.
            </span>
          </div>
        </div>

        {/* Classroom banner */}
        <div className="content-panel">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="app-brand-mark">
              <ImageIcon size={20} />
            </div>
            <div>
              <h3 className="panel-title">Classroom banner</h3>
              <p className="text-muted small mb-0">
                Give your classroom its own visual identity.
              </p>
            </div>
          </div>

          <div
            className="d-flex align-items-center justify-content-center overflow-hidden mb-3 rounded-3"
            style={{
              height: 210,
              border: '1px dashed var(--border)',
              background: 'var(--surface-alt)',
            }}
          >
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Classroom banner preview"
                className="w-100 h-100"
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="text-center text-muted p-3">
                <div className="fw-semibold text-body">
                  Your banner preview will appear here
                </div>
                <small>Choose an image to personalize your classroom.</small>
              </div>
            )}
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <label htmlFor="bannerPart" className="btn-secondary-custom mb-0">
              <Upload size={16} />
              Choose banner
            </label>
            <button
              type="button"
              onClick={handleRemoveBanner}
              className="btn-danger-custom"
              disabled={!bannerFile}
            >
              <Trash2 size={16} />
              Remove banner
            </button>
            <input
              id="bannerPart"
              type="file"
              accept="image/*"
              className="d-none"
              onChange={handleBannerChange}
            />
            <span className="w-100 small text-muted">
              {bannerFile ? bannerFile.name : 'No image selected'}
            </span>
          </div>
          {errors.bannerPart && (
            <div className="invalid-feedback d-block">{errors.bannerPart.message}</div>
          )}
        </div>

        {/* Mark visibility */}
        <div className="content-panel">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="app-brand-mark">
              <BarChart3 size={20} />
            </div>
            <div>
              <h3 className="panel-title">Mark visibility</h3>
              <p className="text-muted small mb-0">
                Choose how students can view their marks in this classroom.
              </p>
            </div>
          </div>

          <div className="row g-3">
            {VISIBILITY_OPTIONS.map((option) => (
              <div key={option.value} className="col-md-6">
                <label
                  className="d-flex align-items-start gap-2 p-3 rounded-3 h-100"
                  style={{
                    border: '1px solid var(--border)',
                    background: 'var(--surface-alt)',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="mt-1"
                    {...register('markVisibility')}
                  />
                  <div>
                    <strong className="d-block">{option.title}</strong>
                    <span className="small text-muted">{option.description}</span>
                  </div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="d-flex justify-content-end gap-2 mt-4">
          <Link to="/home" className="btn-secondary-custom">
            Cancel
          </Link>
          <button
            type="submit"
            className="btn-success-custom"
            disabled={isSubmitting}
          >
            <Plus size={16} />
            {isSubmitting ? 'Creating...' : 'Create classroom'}
          </button>
        </div>
      </form>
    </div>
  );
}