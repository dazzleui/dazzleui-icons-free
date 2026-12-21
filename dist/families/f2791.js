import {createElement} from "react";
import {LinearFilmVideoStarSharpHalf} from "../icons/LinearFilmVideoStarSharpHalf.js";
const styles={linear:LinearFilmVideoStarSharpHalf};
function StarSharpHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {StarSharpHalf};
