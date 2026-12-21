const {createElement}=require("react");
const {LinearMapsSearchAlt1}=require("../icons/LinearMapsSearchAlt1.cjs");
const styles={linear:LinearMapsSearchAlt1};
function SearchAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SearchAlt1=SearchAlt1;
