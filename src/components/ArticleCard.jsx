import { ArrowUpRight, Clock3 } from 'lucide-react'

export default function ArticleCard({ article, index = 0 }) {
  return (
    <article className="article-card reveal" style={{ '--delay': `${index * 100}ms` }}>
      <a href={`#artikel-${article.slug}`} className="article-image-wrap">
        <img src={article.image} alt={article.title} className="article-image" loading="lazy" />
        <span className="image-arrow"><ArrowUpRight size={18}/></span>
      </a>
      <div className="article-meta">
        <span className="category-tag">{article.category}</span>
        <span>{article.date}</span>
      </div>
      <a href={`#artikel-${article.slug}`} className="article-title-link"><h3>{article.title}</h3></a>
      <p className="article-excerpt">{article.excerpt}</p>
      <div className="article-byline">
        <span className="avatar">{article.author.slice(0,1)}</span>
        <span>{article.author}</span>
        {article.authorDepartment && <span className="rounded-full bg-[#e8eddd] px-2 py-1 text-[9px] font-semibold text-[#68764f]">{article.authorDepartment}</span>}
        <span className="read-time"><Clock3 size={13}/>{article.read}</span>
      </div>
    </article>
  )
}
