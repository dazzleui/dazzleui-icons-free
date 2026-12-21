const {createElement}=require("react");
const {LinearEditingXmarkLarge}=require("../icons/LinearEditingXmarkLarge.cjs");
const styles={linear:LinearEditingXmarkLarge};
function XmarkLarge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.XmarkLarge=XmarkLarge;
