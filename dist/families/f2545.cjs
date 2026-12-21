const {createElement}=require("react");
const {LinearEditingXmark}=require("../icons/LinearEditingXmark.cjs");
const styles={linear:LinearEditingXmark};
function Xmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Xmark=Xmark;
