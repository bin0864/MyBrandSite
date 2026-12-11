import React from 'react'
import Button from './Button'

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
          <Button
            href={linkHref}
            className={linkClass}
          >
            {linkText}
          </Button>
        )}
      </div>
    </div>
  )
}

export default SectionTitle