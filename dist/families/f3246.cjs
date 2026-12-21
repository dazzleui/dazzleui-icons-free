const {createElement}=require("react");
const {LinearTextFormattingBorderClear}=require("../icons/LinearTextFormattingBorderClear.cjs");
const styles={linear:LinearTextFormattingBorderClear};
function BorderClear({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BorderClear=BorderClear;
