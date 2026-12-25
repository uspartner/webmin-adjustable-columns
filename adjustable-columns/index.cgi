#!/usr/bin/perl
# Adjustable Columns: the page. Shows if the columns can be widened in Webmin and in Usermin, with a button to change it.
require './columns-lib.pl';
&ui_print_header(undef, $text{'index_title'}, "", undef, 1, 1);

print "<p>When this is <b>On</b>, every table with more than 1 column can be made wider or narrower, ",
      "like the File Explorer of Windows: put the mouse on the line between 2 columns (the pointer becomes &harr;), ",
      "hold a mouse button down, move left or right, and let go. The column stays that wide, also the next time ",
      "you open the same page. Double-click on the line to go back to the normal width.</p>\n";

print &ui_columns_start([ "Where", "Columns you can widen", "Version", "Change it" ], 100);
foreach my $p (&places()) {
	my ($on, $ver, $why) = &status($p);
	my $btn;
	if ($why) {
		$btn = &html_escape($why);
		}
	else {
		$btn = &ui_form_start("save.cgi", "post").
		       &ui_hidden("place", $p->{'id'}).
		       &ui_hidden("do", $on ? "off" : "on").
		       &ui_submit($on ? "Turn off" : "Turn on").
		       &ui_form_end();
		}
	print &ui_columns_row([ $p->{'name'}, $on ? "On" : "Off", $ver || "-", $btn ]);
	}
print &ui_columns_end();

print "<p>After you press a button, press <b>F5</b> once: the page loads again with the change.</p>\n";
print "<p>Try it on the table above: put the mouse on the line between <b>Where</b> and <b>Columns you can widen</b>.</p>\n";
print "<p>The widths are kept in your own browser, for you only. They do not change anything on the server.</p>\n";

&ui_print_footer("/", $text{'index'});
