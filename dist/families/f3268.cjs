const {createElement}=require("react");
const {LinearTextFormattingFilterXmark}=require("../icons/LinearTextFormattingFilterXmark.cjs");
const styles={linear:LinearTextFormattingFilterXmark};
function FilterXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilterXmark=FilterXmark;
