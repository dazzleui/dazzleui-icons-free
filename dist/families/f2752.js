import {createElement} from "react";
import {LinearFilmVideoClapperboard} from "../icons/LinearFilmVideoClapperboard.js";
const styles={linear:LinearFilmVideoClapperboard};
function Clapperboard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Clapperboard};
