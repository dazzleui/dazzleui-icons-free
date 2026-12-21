import {createElement} from "react";
import {LinearFilmVideoSquareRss} from "../icons/LinearFilmVideoSquareRss.js";
const styles={linear:LinearFilmVideoSquareRss};
function SquareRss({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareRss};
