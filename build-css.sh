#!/bin/sh
# Regenerate styles.min.css (the file the site loads) from styles.css (the
# readable source). Run this after every edit to styles.css.
perl -0777 -pe 's{/\*.*?\*/}{}gs; s/[ \t\r\n]+/ /g; s/ ?([{};,>]) ?/$1/g; s/;}/}/g; s/^ //;' styles.css > styles.min.css
echo "styles.min.css updated"
# 3D branch: the same stylesheet in the single violet palette (the page loads this one)
perl 3d/theme.pl < styles.min.css > styles.violet.min.css
echo "styles.violet.min.css updated"
