import type { DefaultNodeTypes } from '@payloadcms/richtext-lexical'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'
import React from 'react'

const jsxConverters: JSXConvertersFunction<DefaultNodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
})

export const RichText: React.FC<{
  lexicalData: SerializedEditorState
}> = ({ lexicalData }) => {
  return <PayloadRichText converters={jsxConverters} data={lexicalData} />
}
