// Loaded before tests and scripts (see bunfig.toml). Lets Bun import `.imba` files directly.
import { plugin } from "bun";
import { imbaPlugin } from "./imba-plugin";

plugin(imbaPlugin("node"));
