const {createElement}=require("react");
const {LinearFilmVideoSquareSlidersVertical}=require("../icons/LinearFilmVideoSquareSlidersVertical.cjs");
const styles={linear:LinearFilmVideoSquareSlidersVertical};
function SquareSlidersVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareSlidersVertical=SquareSlidersVertical;
