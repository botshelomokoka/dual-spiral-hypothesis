# Data policy

## Scope

This directory is for data used in the research, together with documentation
needed to understand provenance and transformations. No dataset is implied to
be present merely because this policy exists.

An initial check of selected proposed sources is in
`../research/DATA_SOURCE_AUDIT.md`. It is not a blanket approval to download,
redistribute, or combine those datasets.

## Provenance and reproducibility

For each dataset, document its creator or publisher, title, version, stable
identifier or source URL, retrieval date, licence or terms of use, coverage,
units, known limitations and any required citation. Preserve an unmodified
source copy when the terms permit it; otherwise record where and how it can be
obtained.

Keep source data separate from derived data. Record transformations,
conversions, filtering, linkage, exclusions and imputation in reproducible
scripts or a clear log. Preserve row-level or aggregate provenance where
practicable. Do not overwrite source values with cleaned or inferred values.

## Quality and uncertainty

Record missingness, measurement error, changes in definitions, coverage
limitations, selection effects and uncertainty. Distinguish observed values
from derived, estimated, interpreted and projected values. Explain any
imputation and assess its effect on results. Historical absence of a record
must not be treated as proof that an event did not occur.

## Rights, privacy and security

Respect copyright, licences, access controls, privacy obligations and
third-party terms. Do not commit credentials, private personal data, restricted
records or data whose redistribution is not authorized. Where data cannot be
redistributed, provide permitted metadata, access instructions and reproducible
processing steps without exposing protected information.

## File conventions

Use descriptive filenames and document formats, units, date conventions,
geographic scope and version. Keep raw, intermediate and analysis-ready
materials clearly distinguishable. Exclude generated, temporary, cached and
restricted files from version control as appropriate.
