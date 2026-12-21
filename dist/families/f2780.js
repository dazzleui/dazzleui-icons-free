import {createElement} from "react";
import {LinearFilmVideoRadio} from "../icons/LinearFilmVideoRadio.js";
const styles={linear:LinearFilmVideoRadio};
function Radio({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Radio};
