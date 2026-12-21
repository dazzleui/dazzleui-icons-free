const {createElement}=require("react");
const {LinearShapesStars}=require("../icons/LinearShapesStars.cjs");
const styles={linear:LinearShapesStars};
function Stars({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Stars=Stars;
