const {createElement}=require("react");
const {LinearFilmVideoSquareRss}=require("../icons/LinearFilmVideoSquareRss.cjs");
const styles={linear:LinearFilmVideoSquareRss};
function SquareRss({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareRss=SquareRss;
