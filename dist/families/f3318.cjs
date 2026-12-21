const {createElement}=require("react");
const {LinearTextFormattingTableAlt}=require("../icons/LinearTextFormattingTableAlt.cjs");
const styles={linear:LinearTextFormattingTableAlt};
function TableAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TableAlt=TableAlt;
