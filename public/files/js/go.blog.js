/* go.blog.js */
(async function(){
  let sia=new Aing({
    title: 'Bahaya Bullying',
    content: 'Bullying bisa menyebabkan kematian.',
    author: '9r3i',
    tags: ['Bully', 'Perundungan']
  });
  console.log(sia);
  return await sia.go('blog');
})();
class Aing{
  constructor({
    id = crypto.randomUUID(),
    title,
    content,
    author,
    tags = [],
    coverImage = null,
    createdAt = new Date(),
    published = false
  }) {
    this.id = id;
    this.title = title;
    this.slug = this.#generateSlug(title);
    this.content = content;
    this.author = author;
    this.tags = tags;
    this.coverImage = coverImage;
    this.createdAt = new Date(createdAt);
    this.updatedAt = new Date(createdAt);
    this.published = published;
  }

  go(host) {
    return new Promise(resolve=>{
      location.assign(host+'?slug='+this.slug);
      return resolve(location.href);
    });
  }

  // Private helper to create a URL-friendly slug
  #generateSlug(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  // Get estimated reading time (assumes ~200 words per minute)
  get readingTime() {
    const words = this.content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min read`;
  }

  // Generate a short preview snippet
  getExcerpt(maxLength = 150) {
    if (this.content.length <= maxLength) return this.content;
    return this.content.slice(0, maxLength).trim() + '...';
  }

  // Update content and refresh timestamp
  update({ title, content, tags, coverImage }) {
    if (title) {
      this.title = title;
      this.slug = this.#generateSlug(title);
    }
    if (content) this.content = content;
    if (tags) this.tags = tags;
    if (coverImage !== undefined) this.coverImage = coverImage;
    
    this.updatedAt = new Date();
  }

  publish() {
    this.published = true;
    this.updatedAt = new Date();
  }

  unpublish() {
    this.published = false;
  }

  // Serialize for API payloads or localStorage
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      slug: this.slug,
      content: this.content,
      excerpt: this.getExcerpt(),
      readingTime: this.readingTime,
      author: this.author,
      tags: this.tags,
      coverImage: this.coverImage,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
      published: this.published
    };
  }
}

  let sia=new Aing({
    title: 'Bahaya Bullying',
    content: 'Bullying bisa menyebabkan kematian.',
    author: '9r3i',
    tags: ['Bully', 'Perundungan']
  });
  console.log(sia);