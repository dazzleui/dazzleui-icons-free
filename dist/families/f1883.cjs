const {createElement}=require("react");
const {LinearArrowsRepeat}=require("../icons/LinearArrowsRepeat.cjs");
const styles={linear:LinearArrowsRepeat};
function Repeat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Repeat=Repeat;
