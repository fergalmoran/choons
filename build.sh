#!/usr/bin/env bash
yarn build --env production &&
    cp -rv build/* /mnt/frasier/kubes/configs/choons.fergl.ie/html
