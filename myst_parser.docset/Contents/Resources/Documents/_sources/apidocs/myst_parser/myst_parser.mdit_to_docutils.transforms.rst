:py:mod:`myst_parser.mdit_to_docutils.transforms`
=================================================

.. py:module:: myst_parser.mdit_to_docutils.transforms

.. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms
   :allowtitles:

Module Contents
---------------

Classes
~~~~~~~

.. list-table::
   :class: autosummary longtable
   :align: left

   * - :py:obj:`UnreferencedFootnotesDetector <myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector>`
     - .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector
          :summary:
   * - :py:obj:`SortFootnotes <myst_parser.mdit_to_docutils.transforms.SortFootnotes>`
     - .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.SortFootnotes
          :summary:
   * - :py:obj:`CollectFootnotes <myst_parser.mdit_to_docutils.transforms.CollectFootnotes>`
     - .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.CollectFootnotes
          :summary:
   * - :py:obj:`ResolveAnchorIds <myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds>`
     - .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds
          :summary:

API
~~~

.. py:class:: UnreferencedFootnotesDetector(document, startnode=None)
   :canonical: myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector

   Bases: :py:obj:`docutils.transforms.Transform`

   .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector

   .. rubric:: Initialization

   .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector.__init__

   .. py:attribute:: default_priority
      :canonical: myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector.default_priority
      :value: None

      .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector.default_priority

   .. py:method:: apply(**kwargs: typing.Any) -> None
      :canonical: myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector.apply

      .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.UnreferencedFootnotesDetector.apply

.. py:class:: SortFootnotes(document, startnode=None)
   :canonical: myst_parser.mdit_to_docutils.transforms.SortFootnotes

   Bases: :py:obj:`docutils.transforms.Transform`

   .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.SortFootnotes

   .. rubric:: Initialization

   .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.SortFootnotes.__init__

   .. py:attribute:: default_priority
      :canonical: myst_parser.mdit_to_docutils.transforms.SortFootnotes.default_priority
      :value: None

      .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.SortFootnotes.default_priority

   .. py:method:: apply(**kwargs: typing.Any) -> None
      :canonical: myst_parser.mdit_to_docutils.transforms.SortFootnotes.apply

      .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.SortFootnotes.apply

.. py:class:: CollectFootnotes(document, startnode=None)
   :canonical: myst_parser.mdit_to_docutils.transforms.CollectFootnotes

   Bases: :py:obj:`docutils.transforms.Transform`

   .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.CollectFootnotes

   .. rubric:: Initialization

   .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.CollectFootnotes.__init__

   .. py:attribute:: default_priority
      :canonical: myst_parser.mdit_to_docutils.transforms.CollectFootnotes.default_priority
      :value: None

      .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.CollectFootnotes.default_priority

   .. py:method:: apply(**kwargs: typing.Any) -> None
      :canonical: myst_parser.mdit_to_docutils.transforms.CollectFootnotes.apply

      .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.CollectFootnotes.apply

.. py:class:: ResolveAnchorIds(document, startnode=None)
   :canonical: myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds

   Bases: :py:obj:`docutils.transforms.Transform`

   .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds

   .. rubric:: Initialization

   .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds.__init__

   .. py:attribute:: default_priority
      :canonical: myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds.default_priority
      :value: 879

      .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds.default_priority

   .. py:method:: apply(**kwargs: typing.Any) -> None
      :canonical: myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds.apply

      .. autodoc2-docstring:: myst_parser.mdit_to_docutils.transforms.ResolveAnchorIds.apply
