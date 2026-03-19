:py:mod:`myst_parser.parsers.directives`
========================================

.. py:module:: myst_parser.parsers.directives

.. autodoc2-docstring:: myst_parser.parsers.directives
   :allowtitles:

Module Contents
---------------

Classes
~~~~~~~

.. list-table::
   :class: autosummary longtable
   :align: left

   * - :py:obj:`ParseWarnings <myst_parser.parsers.directives.ParseWarnings>`
     - .. autodoc2-docstring:: myst_parser.parsers.directives.ParseWarnings
          :summary:
   * - :py:obj:`DirectiveParsingResult <myst_parser.parsers.directives.DirectiveParsingResult>`
     - .. autodoc2-docstring:: myst_parser.parsers.directives.DirectiveParsingResult
          :summary:

Functions
~~~~~~~~~

.. list-table::
   :class: autosummary longtable
   :align: left

   * - :py:obj:`parse_directive_text <myst_parser.parsers.directives.parse_directive_text>`
     - .. autodoc2-docstring:: myst_parser.parsers.directives.parse_directive_text
          :summary:
   * - :py:obj:`parse_directive_arguments <myst_parser.parsers.directives.parse_directive_arguments>`
     - .. autodoc2-docstring:: myst_parser.parsers.directives.parse_directive_arguments
          :summary:

API
~~~

.. py:class:: ParseWarnings
   :canonical: myst_parser.parsers.directives.ParseWarnings

   .. autodoc2-docstring:: myst_parser.parsers.directives.ParseWarnings

   .. py:attribute:: msg
      :canonical: myst_parser.parsers.directives.ParseWarnings.msg
      :type: str
      :value: None

      .. autodoc2-docstring:: myst_parser.parsers.directives.ParseWarnings.msg

   .. py:attribute:: lineno
      :canonical: myst_parser.parsers.directives.ParseWarnings.lineno
      :type: int | None
      :value: None

      .. autodoc2-docstring:: myst_parser.parsers.directives.ParseWarnings.lineno

   .. py:attribute:: type
      :canonical: myst_parser.parsers.directives.ParseWarnings.type
      :type: myst_parser.warnings_.MystWarnings
      :value: None

      .. autodoc2-docstring:: myst_parser.parsers.directives.ParseWarnings.type

.. py:class:: DirectiveParsingResult
   :canonical: myst_parser.parsers.directives.DirectiveParsingResult

   .. autodoc2-docstring:: myst_parser.parsers.directives.DirectiveParsingResult

   .. py:attribute:: arguments
      :canonical: myst_parser.parsers.directives.DirectiveParsingResult.arguments
      :type: list[str]
      :value: None

      .. autodoc2-docstring:: myst_parser.parsers.directives.DirectiveParsingResult.arguments

   .. py:attribute:: options
      :canonical: myst_parser.parsers.directives.DirectiveParsingResult.options
      :type: dict
      :value: None

      .. autodoc2-docstring:: myst_parser.parsers.directives.DirectiveParsingResult.options

   .. py:attribute:: body
      :canonical: myst_parser.parsers.directives.DirectiveParsingResult.body
      :type: list[str]
      :value: None

      .. autodoc2-docstring:: myst_parser.parsers.directives.DirectiveParsingResult.body

   .. py:attribute:: body_offset
      :canonical: myst_parser.parsers.directives.DirectiveParsingResult.body_offset
      :type: int
      :value: None

      .. autodoc2-docstring:: myst_parser.parsers.directives.DirectiveParsingResult.body_offset

   .. py:attribute:: warnings
      :canonical: myst_parser.parsers.directives.DirectiveParsingResult.warnings
      :type: list[myst_parser.parsers.directives.ParseWarnings]
      :value: None

      .. autodoc2-docstring:: myst_parser.parsers.directives.DirectiveParsingResult.warnings

.. py:function:: parse_directive_text(directive_class: type[docutils.parsers.rst.Directive], first_line: str, content: str, *, line: int | None = None, validate_options: bool = True, additional_options: dict[str, str] | None = None) -> myst_parser.parsers.directives.DirectiveParsingResult
   :canonical: myst_parser.parsers.directives.parse_directive_text

   .. autodoc2-docstring:: myst_parser.parsers.directives.parse_directive_text

.. py:function:: parse_directive_arguments(directive_cls: type[docutils.parsers.rst.Directive], arg_text: str) -> list[str]
   :canonical: myst_parser.parsers.directives.parse_directive_arguments

   .. autodoc2-docstring:: myst_parser.parsers.directives.parse_directive_arguments
