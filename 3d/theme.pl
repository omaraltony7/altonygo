#!/usr/bin/perl
# Rewrites the site's stylesheet into the single violet palette of the 3D version.
#   perl 3d/theme.pl < styles.min.css > 3d/styles.violet.min.css
# Blues, violets, greens and ambers -> one violet family (near-black violet when dark). Reds, greys and white stay.
use strict; use List::Util qw(max min);
local $/; my $css = <STDIN>;
sub hsl { my ($r,$g,$b)=map {$_/255} @_; my ($x,$n)=(max($r,$g,$b),min($r,$g,$b)); my $l=($x+$n)/2; my $d=$x-$n; return (0,0,$l) if $d<1e-6;
  my $s=$l>.5?$d/(2-$x-$n):$d/($x+$n); my $h=$x==$r?($g-$b)/$d+($g<$b?6:0):$x==$g?($b-$r)/$d+2:($r-$g)/$d+4; return ($h*60,$s,$l); }
sub rgb { my ($h,$s,$l)=@_; my $c=(1-abs(2*$l-1))*$s; my $hp=$h/60; my $x=$c*(1-abs($hp-2*int($hp/2)-1)); my $m=$l-$c/2;
  my @c=$hp<1?($c,$x,0):$hp<2?($x,$c,0):$hp<3?(0,$c,$x):$hp<4?(0,$x,$c):$hp<5?($x,0,$c):($c,0,$x); return map {int(($_+$m)*255+.5)} @c; }
sub map_color { my ($r,$g,$b,$a,$fill)=@_; my ($h,$s,$l)=hsl($r,$g,$b);
  return ($r,$g,$b) if $s<.12 || $h<24 || $h>338;                      # neutrals and reds
  return rgb(259,.42,$l*.8) if $l<.3 && !($h>=24&&$h<70);              # navy / deep violet -> near-black violet
  return rgb(257,.55,$l) if $l>.86 && $h>=70;                           # pale tints -> near white
  return rgb(262,.70,min(.50,max(.36,$l*.85))) if $fill && $a>.85 && $l<.8;                   # solid fills carry white text
  return rgb(259,.95,min(.88,max(.74,$l))); }
sub block { my $body=shift; my $clip=$body=~/background-clip:\s*text/;
  $body =~ s{([\w-]+)(\s*:\s*)([^;{}]*)}{ my ($p,$c,$v)=($1,$2,$3); my $fill=(!$clip && $p=~/^background(-color|-image)?$/)?1:0;
    unless ($v=~/url\(/) {
      $v =~ s{rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[,/]\s*([\d.]+)\s*)?\)}{ my $al=defined $4?$4:1; my @n=map_color($1,$2,$3,$al,$fill); $al<1?"rgba($n[0],$n[1],$n[2],$al)":sprintf('#%02x%02x%02x',@n) }ge;
      $v =~ s{#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b}{ my $x=$1; my $t=''; $x=join '',map{$_.$_}split//,$x if length $x==3; if(length $x==8){$t=substr($x,6);$x=substr($x,0,6)} sprintf('#%02x%02x%02x',map_color((map{hex}$x=~/../g),1,$fill)).$t }ge;
    } "$p$c$v" }ge; return $body; }
$css =~ s/\{([^{}]*)\}/'{'.block($1).'}'/ge; print $css;
