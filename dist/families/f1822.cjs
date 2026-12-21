const {createElement}=require("react");
const {LinearArrowsCaretDown}=require("../icons/LinearArrowsCaretDown.cjs");
const styles={linear:LinearArrowsCaretDown};
function CaretDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CaretDown=CaretDown;
