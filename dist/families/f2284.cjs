const {createElement}=require("react");
const {LinearCommunicationPhone}=require("../icons/LinearCommunicationPhone.cjs");
const styles={linear:LinearCommunicationPhone};
function Phone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Phone=Phone;
