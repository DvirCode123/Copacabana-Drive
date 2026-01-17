import socket
import sys

class ClientApp:

    def __init__(self):
        #initialize a socket that support ipv4 and is tcp
        self.s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        # set the port and ip to the one we got (from the docker) 
        dest_ip = sys.argv[1]
        dest_port = int(sys.argv[2])
        #connect to server
        self.s.connect((dest_ip, dest_port))
        


    def excute(self):
        while True:
            #get command from user 
            msg = input()
            #send command to server
            self.send_safetly(msg)
            #recv server's answer
            data = self.recv_safetly()
            #show server's response to user on terminal
            print(data)
        self.s.close()


    def send_safetly(self, data):
        #alter the data so it's in bytes format
        data = data.encode()
        #save the length of the data in bytes
        length = len(data)

        #send every digit in the data's length seperately and \n to notify the end
        for i in str(length) + '\n':
            self.s.send((i).encode('utf-8', errors='ignore'))

        #a variable that stores the current location we send from, which is also the amount if data we already sent
        curr_loc = 0
        #while we haven't sent all the data
        while curr_loc < length:
            #determain how many bytes we will send the next chunk (4096/the rest of what's left)
            end = min(curr_loc + 4096, length)
            #send the data and update the current location
            self.s.send(data[curr_loc:end])
            curr_loc+=4096



    def get_length_of_data(self):
        #receive the first byte (which can be a digit of the number of the length of \n)
        data = self.s.recv(1)
        #collect the number representing the length in a variable
        number = b""
        #while we haven't gotten \n, which means we haven't finished reading the number 
        while data!=b'\n':
            #add the current to digit to the number
            number += data
            #receive another digit
            data = self.s.recv(1)
        #return the length of the upcoming data after changing it to int format
        return int(number.decode())


    def recv_safetly(self):
        #receive the length of the upcoming data
        length = self.get_length_of_data()
        #a variable to store the data received
        data = b""
        #while we haven't received all the data
        while len(data) < length:
            #receive another chunck
            data+= self.s.recv(4096)
        #return the data as a string
        return data.decode()

#create a client and run it
client = ClientApp()
client.excute()