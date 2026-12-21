const {createElement}=require("react");
const {LinearShapesLinesLeaning}=require("../icons/LinearShapesLinesLeaning.cjs");
const styles={linear:LinearShapesLinesLeaning};
function LinesLeaning({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LinesLeaning=LinesLeaning;
