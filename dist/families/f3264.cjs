const {createElement}=require("react");
const {LinearTextFormattingDocumentLayoutRight}=require("../icons/LinearTextFormattingDocumentLayoutRight.cjs");
const styles={linear:LinearTextFormattingDocumentLayoutRight};
function DocumentLayoutRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DocumentLayoutRight=DocumentLayoutRight;
