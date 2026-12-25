#!/usr/bin/perl
# uninstall.pl - runs when the plugin is deleted in Webmin: takes our part out of scripts.js (the rest stays)
require 'columns-lib.pl';

sub module_uninstall
{
foreach my $p (&places()) {
	&turn_off($p);
	}
}

1;
