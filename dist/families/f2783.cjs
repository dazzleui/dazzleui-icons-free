const {createElement}=require("react");
const {LinearFilmVideoSlidersUp}=require("../icons/LinearFilmVideoSlidersUp.cjs");
const styles={linear:LinearFilmVideoSlidersUp};
function SlidersUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SlidersUp=SlidersUp;
