const {createElement}=require("react");
const {LinearEditingPlusLarge}=require("../icons/LinearEditingPlusLarge.cjs");
const styles={linear:LinearEditingPlusLarge};
function PlusLarge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PlusLarge=PlusLarge;
