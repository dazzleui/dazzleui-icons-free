const {createElement}=require("react");
const {LinearEditingPenNib}=require("../icons/LinearEditingPenNib.cjs");
const styles={linear:LinearEditingPenNib};
function PenNib({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PenNib=PenNib;
