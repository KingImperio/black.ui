// SOURCE: Syntax UI
// COMPONENT: MinimalAccordion
// ORIGIN: https://github.com/SyntaxUI/syntaxui/blob/main/src/showcase/components/accordion/MinimalAccordion.tsx
// LICENSE: MIT
// STATUS: raw harvest — not yet adapted to black.ui system

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface AccordionItemProps {
  title: string
  content: string
  isOpen: boolean
  onClick: () => void
}

const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  content,
  isOpen,
  onClick,
}) => {
  return (
    <div className="border-b border-gray-200">
      <button
        className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-gray-900 hover:text-red-500 transition-colors"
        onClick={onClick}
      >
        <span>{title}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-gray-500">{content}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const MinimalAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const items = [
    {
      title: 'What is SyntaxUI?',
      content:
        'SyntaxUI is a collection of pre-built, customizable UI components powered by Tailwind CSS and Framer Motion.',
    },
    {
      title: 'How do I use these components?',
      content:
        'Simply copy the component code into your project and customize it to fit your needs.',
    },
    {
      title: 'Are these components free?',
      content:
        'Yes, all components are free to use under the MIT license.',
    },
  ]

  return (
    <div className="w-full max-w-md">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndex === index}
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  )
}

export default MinimalAccordion
