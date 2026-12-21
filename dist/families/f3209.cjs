const {createElement}=require("react");
const {LinearShapesStarAlt1}=require("../icons/LinearShapesStarAlt1.cjs");
const styles={linear:LinearShapesStarAlt1};
function StarAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.StarAlt1=StarAlt1;
