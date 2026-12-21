const {createElement}=require("react");
const {LinearArrowsRotate}=require("../icons/LinearArrowsRotate.cjs");
const styles={linear:LinearArrowsRotate};
function Rotate({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Rotate=Rotate;
