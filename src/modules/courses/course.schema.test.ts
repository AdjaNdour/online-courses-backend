import { describe, expect, it } from 'vitest'
import { createCourseSchema, updateCourseSchema } from './course.schema.js'
import { CourseCategory } from './courseCategory.js'

describe('course photo URL', () => {
  const photo = 'https://example.com/course.jpg'

  it('accepts a photo URL when creating or updating a course', () => {
    expect(
      createCourseSchema.safeParse({
        title: 'Cours de test',
        description: 'Description du cours',
        photo,
      }).success,
    ).toBe(true)
    expect(updateCourseSchema.safeParse({ photo }).success).toBe(true)
  })

  describe('course category', () => {
    it.each(Object.values(CourseCategory))('accepts category %s', (category) => {
      expect(
        createCourseSchema.safeParse({
          title: 'Cours de test',
          description: 'Description du cours',
          category,
        }).success,
      ).toBe(true)
    })

    it('rejects categories outside the supported list', () => {
      expect(
        createCourseSchema.safeParse({
          title: 'Cours de test',
          description: 'Description du cours',
          category: 'design',
        }).success,
      ).toBe(false)
    })
  })

  it('allows clearing the photo and rejects non-URLs', () => {
    expect(updateCourseSchema.safeParse({ photo: null }).success).toBe(true)
    expect(createCourseSchema.safeParse({
      title: 'Cours de test',
      description: 'Description du cours',
      photo: 'not-a-url',
    }).success).toBe(false)
  })
})
