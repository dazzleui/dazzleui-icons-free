const {createElement}=require("react");
const {LinearArrowsInfinity}=require("../icons/LinearArrowsInfinity.cjs");
const styles={linear:LinearArrowsInfinity};
function Infinity({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Infinity=Infinity;
