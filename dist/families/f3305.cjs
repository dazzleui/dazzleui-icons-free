const {createElement}=require("react");
const {LinearTextFormattingResizeHandle}=require("../icons/LinearTextFormattingResizeHandle.cjs");
const styles={linear:LinearTextFormattingResizeHandle};
function ResizeHandle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ResizeHandle=ResizeHandle;
