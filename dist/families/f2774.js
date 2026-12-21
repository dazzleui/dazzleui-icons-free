import {createElement} from "react";
import {LinearFilmVideoListMusic} from "../icons/LinearFilmVideoListMusic.js";
const styles={linear:LinearFilmVideoListMusic};
function ListMusic({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ListMusic};
