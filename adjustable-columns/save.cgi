#!/usr/bin/perl
# Adjustable Columns: the buttons Turn on and Turn off
require './columns-lib.pl';
&ReadParse();
&error("Use the buttons of the Adjustable Columns page") if ($ENV{'REQUEST_METHOD'} ne 'POST');
my ($p) = grep { $_->{'id'} eq $in{'place'} } &places();
&error("Unknown place") if (!$p);
&error("Unknown button") if ($in{'do'} ne 'on' && $in{'do'} ne 'off');
my $err = $in{'do'} eq 'on' ? &turn_on($p) : &turn_off($p);
&error(&html_escape($err)) if ($err);
&webmin_log($in{'do'}, undef, $p->{'name'});
&redirect("");
