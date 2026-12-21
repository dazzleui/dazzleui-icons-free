const {createElement}=require("react");
const {LinearFilmVideoSquareSliders}=require("../icons/LinearFilmVideoSquareSliders.cjs");
const styles={linear:LinearFilmVideoSquareSliders};
function SquareSliders({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareSliders=SquareSliders;
