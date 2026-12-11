import React from 'react'

const SectionTitle = ({
  eyebrow,
  title,
  linkText,
  linkClass = '',
  linkHref = '#'
}) => {
  const lines = Array.isArray(title) ? title : [title]

  return (
    <div className="section-title">
      <div>
        <p className="eyebrow">{eyebrow}</p>

        <h2>
          {lines.map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < lines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </h2>

        {linkText && (
          <a
            href={linkHref}
            className={`btn ${linkClass}`.trim()}
          >
            {linkText}
          </a>
        )}
      </div>
    </div>
  )
}

export default SectionTitle