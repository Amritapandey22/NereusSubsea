#!/bin/zsh
# Downloads the 20 site images from Pexels (free licence) at web sizes. Run from the project root.
set -e
out=public/media/img
mkdir -p $out
typeset -A imgs
imgs=(
  svc-maintenance 3098965
  svc-repair 34326115
  svc-inspection 11634173
  svc-salvage 4809130
  svc-specialist 15610937
  svc-fleet 6905015
  svc-rov 13478691
  svc-agency 36652827
  port-01 33586980
  port-02 20712619
  port-03 30090435
  port-04 15346128
  port-05 7519262
  port-06 25153797
  port-07 35459333
  port-08 4570835
  port-09 17311127
  port-10 35829185
  port-11 16229885
  port-12 13025947
)
for name id in ${(kv)imgs}; do
  w=1100; [[ $name == port-* ]] && w=720
  curl -sSfL -o "$out/$name.webp" "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&fm=webp&fit=crop&w=$w&h=$(( w * 5 / 4 ))"
  print "$name $(file -b --mime-type $out/$name.webp) $(( $(stat -f%z $out/$name.webp) / 1024 ))KB"
done
