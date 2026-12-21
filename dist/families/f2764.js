import {createElement} from "react";
import {LinearFilmVideoDial} from "../icons/LinearFilmVideoDial.js";
const styles={linear:LinearFilmVideoDial};
function Dial({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Dial};
