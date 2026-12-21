const {createElement}=require("react");
const {LinearTextFormattingListUlAlt}=require("../icons/LinearTextFormattingListUlAlt.cjs");
const styles={linear:LinearTextFormattingListUlAlt};
function ListUlAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ListUlAlt=ListUlAlt;
