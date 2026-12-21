const {createElement}=require("react");
const {LinearEditingPenNibSlash}=require("../icons/LinearEditingPenNibSlash.cjs");
const styles={linear:LinearEditingPenNibSlash};
function PenNibSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PenNibSlash=PenNibSlash;
