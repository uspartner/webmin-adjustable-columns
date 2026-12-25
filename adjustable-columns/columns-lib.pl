# columns-lib.pl - Adjustable Columns (Webmin plugin by USPartner.ca)
# The plugin puts one small script (usp-columns.js) in the file scripts.js of the Authentic theme, for Webmin
# and for Usermin. The theme adds that file to every page it shows. Anything else already in scripts.js stays:
# our part sits between 2 marker lines, and only that part is ever changed or removed.
BEGIN { push(@INC, ".."); };
use WebminCore;
&init_config();

our $begin  = "/* ==== begin: Adjustable Columns plugin (do not change the lines between begin and end) ==== */";
our $end    = "/* ==== end: Adjustable Columns plugin ==== */";
# an older copy of the same script, put there by hand without the marker lines
our $legacy = "/* USPartner: adjustable columns";

# Where the script can go: Webmin always, Usermin when it is installed on this server
sub places
{
my @p = ( { 'id' => 'webmin', 'name' => 'Webmin', 'dir' => "$config_directory/authentic-theme" } );
my $u = $config_directory;
$u =~ s/webmin$/usermin/;
if ($u ne $config_directory && -d $u) {
	push(@p, { 'id' => 'usermin', 'name' => 'Usermin', 'dir' => "$u/authentic-theme" });
	}
return @p;
}

# The text without our part (the rest of the file is kept as it is)
sub strip_ours
{
my ($t) = @_;
$t =~ s/\Q$begin\E.*?\Q$end\E\n?//gs;
my $i = index($t, $legacy);
$t = substr($t, 0, $i) if ($i >= 0);
$t =~ s/\s+$//;
return $t;
}

# (1 = on, version number, why it cannot be used)
sub status
{
my ($p) = @_;
return (0, undef, "The Authentic theme was not found in $p->{'dir'}") if (!-d $p->{'dir'});
my $f = "$p->{'dir'}/scripts.js";
my $t = -r $f ? &read_file_contents($f) : "";
return (0) if (index($t, $begin) < 0 && index($t, $legacy) < 0);
my ($v) = $t =~ /window\.uspColumns\s*=\s*(\d+)/;
return (1, $v);
}

# Keeps the file as it was before the plugin changed it the first time
sub keep_copy
{
my ($p, $old) = @_;
return if ($old eq "");
&make_dir($module_config_directory, 0700) if (!-d $module_config_directory);
my $c = "$module_config_directory/$p->{'id'}-scripts.js-before-first-change";
return if (-e $c);
&open_tempfile(COPY, ">$c", 0, 1);
&print_tempfile(COPY, $old);
&close_tempfile(COPY);
}

sub write_js
{
my ($f, $t) = @_;
&open_tempfile(JS, ">$f", 0, 1) || return "Cannot write $f";
&print_tempfile(JS, $t);
&close_tempfile(JS) || return "Cannot write $f";
chmod(0644, $f);
return undef;
}

# Puts our part in scripts.js (or replaces it with the new version); returns an error text, or nothing
sub turn_on
{
my ($p) = @_;
return "The Authentic theme of $p->{'name'} was not found in $p->{'dir'}" if (!-d $p->{'dir'});
my $js = &read_file_contents("$module_root_directory/usp-columns.js");
return "The file usp-columns.js of the plugin is missing" if ($js !~ /uspColumns/);
$js =~ s/\s+$//;
my $f = "$p->{'dir'}/scripts.js";
my $old = -r $f ? &read_file_contents($f) : "";
&keep_copy($p, $old);
my $new = &strip_ours($old);
$new .= "\n\n" if ($new ne "");
$new .= "$begin\n$js\n$end\n";
return &write_js($f, $new);
}

# Takes our part out of scripts.js; the file is deleted only if nothing else was in it
sub turn_off
{
my ($p) = @_;
my $f = "$p->{'dir'}/scripts.js";
return undef if (!-r $f);
my $old = &read_file_contents($f);
&keep_copy($p, $old);
my $new = &strip_ours($old);
return undef if ($new eq $old);
if ($new eq "") {
	&unlink_file($f);
	return undef;
	}
return &write_js($f, "$new\n");
}

1;
