import type {BlockAnnotationProps} from 'sanity'

export function TextColorIcon() {
  return (
    <span
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 1,
        fontWeight: 700,
        fontSize: '0.85em',
      }}
    >
      <span>A</span>
      <span
        style={{
          width: '12px',
          height: '2.5px',
          marginTop: '1px',
          borderRadius: '1px',
          background: 'linear-gradient(90deg, #ef4444, #eab308, #22c55e, #3b82f6)',
        }}
      />
    </span>
  )
}

export function TextColorAnnotation(props: BlockAnnotationProps) {
  const color = (props.value as {color?: string} | undefined)?.color?.trim()
  return props.renderDefault({
    ...props,
    textElement: (
      <span style={color ? {color} : undefined}>
        {props.textElement}
      </span>
    ),
  })
}
