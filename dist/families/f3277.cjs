const {createElement}=require("react");
const {LinearTextFormattingHorizontalRule}=require("../icons/LinearTextFormattingHorizontalRule.cjs");
const styles={linear:LinearTextFormattingHorizontalRule};
function HorizontalRule({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HorizontalRule=HorizontalRule;
