import { Link } from 'react-router-dom'
import { Star, Clock, Users, BookOpen } from 'lucide-react'
import { Badge } from '@/shared/ui'
import type { Course, EnrolledCourse } from '../model/types'

interface CourseCardProps {
  course: Course
  enrollment?: EnrolledCourse
  /** Slot for feature-level action buttons (e.g. EnrollButton). */
  actionSlot?: React.ReactNode
}

const levelVariant = {
  beginner:     'success',
  intermediate: 'warning',
  advanced:     'info',
} as const

export function CourseCard({ course, enrollment, actionSlot }: CourseCardProps) {
  const {
    title, description, instructor, thumbnailUrl,
    duration, level, rating, studentsCount, lessonsCount, price, tags,
  } = course

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Thumbnail */}
      <Link to={`/courses/${course.id}`} className="relative h-44 bg-slate-100 block">
        <img
          src={thumbnailUrl}
          alt={title}
          className="h-full w-full object-cover"
        />
        {price === 0 && (
          <span className="absolute top-2 right-2 rounded-full bg-green-600 px-2 py-0.5 text-xs font-semibold text-white">
            Free
          </span>
        )}
        {enrollment && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200">
            <div
              className="h-full bg-indigo-500 transition-all"
              style={{ width: `${enrollment.progress}%` }}
            />
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          <Badge variant={levelVariant[level]}>{level}</Badge>
          {tags.slice(0, 2).map(tag => (
            <Badge key={tag} variant="muted">{tag}</Badge>
          ))}
        </div>

        {/* Title & instructor */}
        <h3 className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
          {title}
        </h3>
        <p className="text-xs text-slate-500">by {instructor}</p>

        {/* Description */}
        <p className="text-xs text-slate-600 line-clamp-2 flex-1">{description}</p>

        {/* Stats */}
        <ul className="flex flex-wrap gap-3 text-xs text-slate-500 pt-1">
          <li className="flex items-center gap-1">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            {rating.toFixed(1)}
          </li>
          <li className="flex items-center gap-1">
            <Clock size={12} />
            {Math.floor(duration / 60)}h {duration % 60}m
          </li>
          <li className="flex items-center gap-1">
            <BookOpen size={12} />
            {lessonsCount} lessons
          </li>
          <li className="flex items-center gap-1">
            <Users size={12} />
            {studentsCount.toLocaleString()}
          </li>
        </ul>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-base font-bold text-slate-900">
            {price === 0 ? 'Free' : `$${price}`}
          </span>
          {actionSlot}
        </div>
      </div>
    </article>
  )
}
