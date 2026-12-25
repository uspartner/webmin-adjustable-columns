#!/usr/bin/perl
# postinstall.pl - runs once when Webmin installs the plugin: turns the columns on in Webmin and Usermin
require 'columns-lib.pl';

sub module_install
{
foreach my $p (&places()) {
	&turn_on($p) if (-d $p->{'dir'});
	}
}

1;
